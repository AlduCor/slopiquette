// Run on the build host with Playwright and Chromium installed. Commit the PNGs.
import { readFile, mkdir } from 'node:fs/promises';
import { createRequire } from 'node:module';
const require = createRequire(process.env.PLAYWRIGHT_PACKAGE || import.meta.url);
const { chromium } = require('playwright');
const root = new URL('../', import.meta.url);
const locales = JSON.parse(await readFile(new URL('locales/site.json', root), 'utf8'));
const font = (await readFile(new URL('site/fonts/hanken-medium.ttf', root))).toString('base64');
const escape = text => text.replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
await mkdir(new URL('site/og/', root), { recursive: true });
const browser = await chromium.launch({ headless: true });
try {
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
  for (const [code, text] of Object.entries(locales)) {
    await page.setContent(`<!doctype html><html lang="${code}" dir="${text.dir}"><head><meta charset="utf-8"><style>
      @font-face{font-family:Hanken;src:url(data:font/ttf;base64,${font})}*{box-sizing:border-box}body{margin:0;width:1200px;height:630px;background:#3d552e;color:#fff;font-family:Hanken,Arial,sans-serif;padding:64px 72px;display:flex;flex-direction:column;justify-content:space-between}h1{font-size:100px;letter-spacing:-3px;line-height:1;margin:0;font-weight:500}p{font-size:58px;line-height:1.2;max-width:960px;margin:0;font-weight:500;text-wrap:balance}.address{font-size:26px;line-height:1.3;letter-spacing:0;color:#dce5d5}html[dir=rtl] h1{direction:ltr;text-align:right}html[lang=hi] p{line-height:1.4}
      </style></head><body><h1>Slopiquette</h1><p>${escape(text.ogDescription)}</p><div class="address" dir="ltr">slopiquette.com/${code}/</div></body></html>`);
    await page.evaluate(() => document.fonts.ready);
    const fits = await page.evaluate(() => document.body.scrollHeight === 630 && [...document.querySelectorAll('body > *')].every(el => el.getBoundingClientRect().right <= 1129 && el.getBoundingClientRect().bottom <= 567));
    if (!fits) throw new Error(`OG text overflow: ${code}`);
    await page.screenshot({ path: new URL(`site/og/${code}.png`, root).pathname });
  }
} finally { await browser.close(); }
console.log(`Rendered ${Object.keys(locales).length} social cards.`);
