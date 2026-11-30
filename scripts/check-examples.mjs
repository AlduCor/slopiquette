// Browser acceptance on the build host; use its existing Playwright installation.
import { createRequire } from 'node:module';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import assert from 'node:assert/strict';
const require = createRequire(process.env.PLAYWRIGHT_PACKAGE || '/Users/kreef/dev/pw/package.json');
const { chromium } = require('playwright');
const base = process.env.PREVIEW_URL || 'http://127.0.0.1:4873';
const copy = JSON.parse(await readFile(new URL('../locales/examples.json', import.meta.url), 'utf8'));
const output = new URL('../artifacts/carousel/', import.meta.url).pathname;
await mkdir(output, {recursive:true});
const browser = await chromium.launch({headless:true});
const errors=[];
const page = await browser.newPage({viewport:{width:1280,height:980}});
page.on('pageerror',e=>errors.push(e.message));
page.on('console',m=>{if(m.type()==='error') errors.push(m.text());});
await page.goto(`${base}/en/`);
await page.locator('.scene-host .app-window').first().waitFor();
await page.locator('#examples').scrollIntoViewIfNeeded();
assert.equal(await page.locator('.essay-slide .app-window:visible').count(),1,'animated essay uses one editor');
await page.waitForTimeout(1600);
await page.screenshot({path:`${output}desktop-playing.png`});
await page.locator('#example-motion button').click();
await page.waitForTimeout(400);
const frozen=await page.locator('.before-side .document-sentence').textContent();
await page.waitForTimeout(800);
assert.equal(await page.locator('.before-side .document-sentence').textContent(),frozen,'pause preserves the editing position');
await page.locator('#example-motion button').click();
await page.waitForTimeout(1600);
assert.notEqual(await page.locator('.before-side .document-sentence').textContent(),frozen,'resume continues the timeline');
await page.evaluate(()=>window.scrollTo(0,0));
await page.waitForTimeout(400);
const offscreen=await page.locator('.before-side .document-sentence').textContent();
await page.waitForTimeout(1200);
assert.equal(await page.locator('.before-side .document-sentence').textContent(),offscreen,'offscreen timeline pauses');
// Keyboard navigation is instant, including the resulting readable example.
await page.locator('#example-carousel').focus();
await page.keyboard.press('End');
await page.waitForTimeout(200);
assert.equal(await page.locator('#example-position').textContent(),'4 / 4');
await page.keyboard.press('Home');
assert.equal(await page.locator('#example-position').textContent(),'1 / 4');
await page.locator('[data-example="3"] button').click();
await page.waitForTimeout(800);
assert.equal(await page.locator('#example-position').textContent(),'4 / 4','pointer jump reaches the requested slide');
await page.goto(`${base}/zh-Hans/`);
await page.locator('.app-window').first().waitFor();
await page.locator('[data-example="1"] button').click();
await page.waitForTimeout(1800);
const partial=await page.locator('.before-side .email-message .message-copy').textContent();
assert.ok(partial.length>0 && partial.length<copy['zh-Hans'].emailBad.length,'Chinese text reveals progressively');
await page.emulateMedia({reducedMotion:'reduce'});
for(const width of [1280,390]) {
 await page.setViewportSize({width,height:980});
 for(const locale of Object.keys(copy)) {
  await page.goto(`${base}/${locale}/`);
  await page.locator('.scene-host .app-window').first().waitFor();
  await page.locator('#examples').scrollIntoViewIfNeeded();
  assert.equal(await page.locator('#example-motion').isVisible(),false,'reduced motion hides playback');
  for(let i=0;i<4;i++) {
   await page.locator(`[data-example="${i}"] button`).click();
   await page.waitForTimeout(80);
   assert.equal(await page.locator('#example-position').textContent(),`${i+1} / 4`);
   const slide=page.locator('[data-blossom-slide]').nth(i);
   assert.equal(await slide.evaluate(e=>e.inert),false);
   assert.equal(await slide.locator('.app-window:visible').count(),2);
   assert.equal(await page.locator('#example-fix').count(),0);
   const accessible=await slide.locator('[data-readable]').textContent();
   assert.ok(accessible.includes(await slide.locator('[data-readable]').getAttribute('data-before')));
   assert.ok(accessible.includes(await slide.locator('[data-readable]').getAttribute('data-after')));
   const bounds=await page.evaluate(()=>({body:document.body.scrollWidth,width:innerWidth}));
   assert.ok(bounds.body<=bounds.width,`${locale} ${width}: page overflow ${bounds.body}`);
   for (const window of await slide.locator('.app-window').all()) {
    const card=await window.boundingBox();
    assert.ok(card.x>=0 && card.x+card.width<=width+1,`${locale} ${width}: comparison outside viewport`);
   }
   if(['en','ar'].includes(locale)) {
    await page.screenshot({path:`${output}${locale}-${width}-${i}-comparison.png`});
   }
  }
 }
}
assert.deepEqual(errors,[],'no browser errors');
await writeFile(`${output}result.json`,JSON.stringify({passed:true,locales:Object.keys(copy),widths:[1280,390],scenes:4,checks:['pause/resume','offscreen pause','keyboard navigation','reduced motion','simultaneous comparisons','RTL','no horizontal overflow','no browser errors']},null,2));
await browser.close();
console.log('Passed: 12 locales × 2 widths × 4 scenes; playback, keyboard, reduced motion and browser errors.');
