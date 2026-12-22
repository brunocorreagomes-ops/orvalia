import { chromium } from 'playwright';
import assert from 'node:assert/strict';
import { mkdir } from 'node:fs/promises';
await mkdir('validation-screenshots',{recursive:true});
const browser=await chromium.launch();
try {
 for(const width of [360,390,430,768,1440]){
  const page=await browser.newPage({viewport:{width,height:900},reducedMotion:'reduce'});
  await page.goto('http://127.0.0.1:4173/',{waitUntil:'networkidle'});
  const links=page.locator('.orv-journey-links a');
  assert.equal(await links.count(),4);
  assert.ok(await page.locator('.orv-opening-copy .orv-journey').count());
  assert.ok(await page.evaluate(()=>Boolean(document.querySelector('.orv-journey').compareDocumentPosition(document.querySelector('.orv-hero-project')) & Node.DOCUMENT_POSITION_FOLLOWING)));
  const sector=page.locator('.orv-sector-detail');
  await sector.locator('summary').click();
  assert.equal(await sector.evaluate(el=>el.open),true);
  await sector.locator('summary').click();
  assert.equal(await sector.evaluate(el=>el.open),false);
  await page.evaluate(()=>window.scrollTo(0,0));
  await page.waitForTimeout(350);
  assert.ok(await page.evaluate(()=>document.querySelector('.orv-opening-label').getBoundingClientRect().top>=document.querySelector('header').getBoundingClientRect().bottom-1));
  for(const [i,path] of ['/consultoria-comercial/','/gestao-empresarial/','/marketing-digital/','/automacao-empresarial/'].entries())assert.equal(await links.nth(i).getAttribute('href'),path);
  const details=page.locator('.orv-problem-detail');
  assert.equal(await details.count(),3);
  for(const d of await details.all()){
   const summary=d.locator('summary');
   await summary.focus();await page.keyboard.press('Enter');
   assert.equal(await d.evaluate(el=>el.open),true);
   await page.keyboard.press('Enter');
   assert.equal(await d.evaluate(el=>el.open),false);
  }
  assert.equal(await page.locator('h1').count(),1);
  assert.equal(await page.locator('.orv-opening-label').evaluate(el=>getComputedStyle(el).animationName),'none');
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
  await page.evaluate(()=>window.scrollTo(0,0));
  await page.waitForTimeout(350);
  await page.screenshot({path:'validation-screenshots/experience-'+width+'.png',fullPage:true});
  await page.close();
 }
}finally{await browser.close()}
