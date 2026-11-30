import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import vm from 'node:vm';
import { JSDOM } from 'jsdom';
import { chooseLanguage, matchLanguage, localizedPath, shareUrl, supported } from '../src/language.js';

test('explicit URL wins, then saved override, then ordered browser preferences', () => {
  assert.equal(chooseLanguage({ pathname:'/fr/', saved:'de', preferences:['af-ZA'] }), 'fr');
  assert.equal(chooseLanguage({ pathname:'/', saved:'de', preferences:['af-ZA'] }), 'de');
  assert.equal(chooseLanguage({ pathname:'/', saved:'invalid', preferences:['xx','af-ZA','fr'] }), 'af');
  assert.equal(chooseLanguage({ pathname:'/', preferences:['xx'] }), 'en');
  assert.equal(matchLanguage('pt-PT'), 'pt-BR');
  assert.equal(matchLanguage('zh-CN'), 'zh-Hans');
  assert.equal(matchLanguage('zh-Hant-TW'), undefined);
  assert.equal(localizedPath('https://untrusted.test', '#main'), '/en/#main');
  assert.equal(shareUrl('https://slopiquette.com', 'ar'), 'https://slopiquette.com/ar/');
});

test('entry negotiation tolerates blocked storage and never overrides a shared language URL', async () => {
  const script = await readFile(new URL('../site/locale.js', import.meta.url), 'utf8');
  const redirects = [];
  const context = { location: { pathname:'/', hash:'#main', replace:path=>redirects.push(path) }, navigator:{ languages:['de-DE'] }, localStorage:{ getItem(){ throw new Error('blocked'); } } };
  vm.runInNewContext(script, context);
  assert.deepEqual(redirects, ['/de/#main']);
  context.location.pathname='/af/'; vm.runInNewContext(script, context);
  assert.equal(redirects.length,1);
});

test('every locale renders the same complete site with local controls and share text', async () => {
  const locales=JSON.parse(await readFile(new URL('../locales/site.json', import.meta.url),'utf8'));
  const keys=Object.keys(locales.en).sort();
  let structure;
  for (const code of supported) {
    assert.deepEqual(Object.keys(locales[code]).sort(),keys);
    const html=await readFile(new URL(`../site/${code}/index.html`,import.meta.url),'utf8');
    const doc=new JSDOM(html).window.document;
    assert.equal(doc.documentElement.lang,code);
    assert.equal(doc.documentElement.dir,code==='ar'?'rtl':'ltr');
    assert.equal(doc.querySelector('#instructions').textContent,locales[code].prompt);
    assert.equal(doc.querySelector('meta[property="og:url"]').content, `https://slopiquette.com/${code}/`);
    assert.equal(doc.querySelector('meta[property="og:image"]').content, `https://slopiquette.com/og/${code}.png`);
    assert.equal(doc.querySelector('meta[property="og:description"]').content, locales[code].ogDescription);
    assert.equal(doc.querySelector('meta[name="twitter:card"]').content, 'summary_large_image');
    assert.equal(doc.querySelector('#share-message').textContent,locales[code].shareMessage);
    assert.equal(doc.querySelector('#language').getAttribute('default-value'),code);
    assert.equal(doc.querySelectorAll('#language ui-select-item').length,supported.length);
    const current=[...doc.querySelectorAll('main *')].map(el=>el.tagName);
    structure ??= current; assert.deepEqual(current,structure,`${code} drifted from the shared template`);
    assert.equal(doc.querySelectorAll('#languages,.short-guide').length,0);
    assert.equal(doc.querySelectorAll('[data-blossom-slide]').length,4);
    assert.equal(doc.querySelectorAll('[data-word]').length,4);
    assert.ok([...doc.querySelectorAll('[data-readable]')].every(el => el.dataset.before && el.dataset.after));
    assert.ok([...doc.querySelectorAll('button')].every(button=>button.textContent.trim()));
  }
});
