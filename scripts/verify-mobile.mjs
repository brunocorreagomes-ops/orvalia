import assert from 'node:assert/strict';
import fs from 'node:fs';
import { chromium } from 'playwright';
const base='http://127.0.0.1:4173';
for(let i=0;i<40;i++){try{if((await fetch(base)).ok)break;}catch{} await new Promise(r=>setTimeout(r,500));}
fs.mkdirSync('validation-screenshots',{recursive:true});
const browser=await chromium.launch({headless:true});
try{
 for(const width of [360,390,430,768,1440]){
  const page=await browser.newPage({viewport:{width,height:900},isMobile:width<600,hasTouch:width<600,deviceScaleFactor:1});
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.goto(base+'/',{waitUntil:'networkidle'});
  assert.equal(await page.locator('h1').count(),1);
  assert.equal(await page.locator('h1').textContent(),'Organize a operação. Venda melhor.');
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'horizontal overflow at '+width);
  const project=page.locator('[data-contact-hero]').getByRole('link',{name:/Quinta de Caraíva/});
  assert.equal(await project.getAttribute('href'),'/portfolio/quinta-de-caraiva/');
  assert(await project.locator('img').evaluate(img=>img.complete && img.naturalWidth>0));
  if(width<1280){await page.getByRole('button',{name:'Abrir menu de navegação'}).click();assert(await page.getByRole('navigation',{name:'Menu de navegação'}).isVisible());await page.getByRole('button',{name:'Fechar menu de navegação'}).click();}
  await page.screenshot({path:'validation-screenshots/home-'+width+'.png',fullPage:true});
  await page.goto(base+'/consultoria-comercial/',{waitUntil:'networkidle'});
  assert(await page.getByRole('heading',{name:'Consultoria comercial',exact:true}).isVisible());
  await page.getByRole('link',{name:'Conversar sobre meu negócio'}).click();
  assert.equal(await page.locator('input[value="Consultoria comercial"]').isChecked(),true);
  assert(await page.locator('a[href^="https://wa.me/"]').first().count()>0);
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'contact overflow at '+width);
  await page.screenshot({path:'validation-screenshots/contact-'+width+'.png',fullPage:true});
  assert.deepEqual(errors,[],'runtime errors at '+width);
  await page.close();
 }
}finally{await browser.close();}
console.log('PASS: navigation, touch interaction, contextual contact, and viewport overflow checks.');
