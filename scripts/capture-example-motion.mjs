// Capture this multi-stage story continuously. The skill's single-transition
// recorder rejects its intentionally delayed animations; keep that limit explicit.
import {createRequire} from 'node:module';
import {mkdir,writeFile} from 'node:fs/promises';
const {chromium}=createRequire(process.env.PLAYWRIGHT_PACKAGE||'/Users/kreef/dev/pw/package.json')('playwright');
const mode=process.argv[2]||'normal';
const dir=new URL(`../artifacts/motion/${mode}/`,import.meta.url).pathname;
await mkdir(dir,{recursive:true});
const browser=await chromium.launch();
const context=await browser.newContext({viewport:{width:1280,height:900},reducedMotion:mode==='reduced'?'reduce':'no-preference',recordVideo:{dir,size:{width:1280,height:900}}});
const page=await context.newPage();
const errors=[];page.on('pageerror',e=>errors.push(e.message));
await page.goto((process.env.PREVIEW_URL||'http://127.0.0.1:4873')+'/en/#examples');
await page.locator('.comparison').first().waitFor();
await page.locator('#examples').scrollIntoViewIfNeeded();
if(mode==='normal') { await page.waitForTimeout(13500); await page.locator('#example-motion button').click(); }
const frames=[];const start=Date.now();
for(let i=0;i<(mode==='normal'?96:8);i++) {
 const screenshotStarted=Date.now()-start;
 const frame=`frame-${String(i).padStart(3,'0')}.png`;
 await page.locator('.example-stage').screenshot({path:dir+frame});
 const elapsed=Date.now()-start;
 const geometry=await page.locator('.essay-slide .before-side [data-word-index]').evaluateAll(words=>words.map(el=>({text:el.textContent,width:el.getBoundingClientRect().width,left:el.getBoundingClientRect().left,top:el.getBoundingClientRect().top})));
 const menu=await page.locator('.word-menu').count();
 frames.push({file:frame,screenshotStarted,elapsed,geometry,menu});
 if (elapsed<2600 || elapsed>3500) await page.waitForTimeout(60);
}
if(mode==='normal') await page.waitForTimeout(5000);
await page.locator('.example-stage').screenshot({path:dir+'settled.png'});
const report={mode,frames,errors,method:'Continuous real-browser screenshots plus WebM recording',limitations:['Not a physical-device FPS measurement','elapsed is screenshot completion; DOM geometry is sampled just after the image; PNG is authoritative','Impeccable motion-capture rejected delayed stages; these are direct continuous captures instead'],checks:{noEmptyWordSlots:frames.every(f=>f.geometry.every(w=>w.width>1 && w.text.length>0))}};
await writeFile(dir+'report.json',JSON.stringify(report,null,2));
await context.close();await browser.close();
console.log(JSON.stringify({mode,frames:frames.length,errors,checks:report.checks}));
