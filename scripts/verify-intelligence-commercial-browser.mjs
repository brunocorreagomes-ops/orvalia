import assert from 'node:assert/strict';
import fs from 'node:fs';
import {chromium} from 'playwright';
const browser=await chromium.launch();
fs.mkdirSync('validation-screenshots',{recursive:true});
try{for(const width of [360,390,430,768,1440]){
const page=await browser.newPage({viewport:{width,height:900},isMobile:width<600,hasTouch:width<600});
const errors=[];page.on('pageerror',e=>errors.push(e.message));page.on('dialog',d=>d.accept());
await page.goto('http://127.0.0.1:4173/intelligence/comercial/');
await page.locator('#leads .leadrow').first().waitFor();
assert.equal(await page.locator('#leads .leadrow').count(),5);
await page.locator('#name').fill('QA fictício');await page.locator('#value').fill('1234');await page.locator('#form button.primary').click();
await page.getByText('QA fictício',{exact:true}).waitFor();await page.reload();await page.getByText('QA fictício',{exact:true}).waitFor();
await page.locator('#restore').setInputFiles({name:'invalid.json',mimeType:'application/json',buffer:Buffer.from('{}')});
await page.getByText(/Restauração recusada/).waitFor();assert.equal(await page.locator('#leads .leadrow').count(),6);
const data=[{id:'qa',name:'Backup fictício',value:500,status:'Aberta',date:new Date().toISOString().slice(0,10)}];
await page.locator('#restore').setInputFiles({name:'backup.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(data))});
await page.getByText('Backup fictício',{exact:true}).waitFor();await page.reload();await page.getByText('Backup fictício',{exact:true}).waitFor();
assert.equal(await page.locator('#leads .leadrow').count(),1);
await page.locator('#reset').click();assert.equal(await page.locator('#leads .leadrow').count(),5);
assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'overflow '+width);
assert.deepEqual(errors,[]);await page.screenshot({path:'validation-screenshots/comercial-'+width+'.png',fullPage:true});await page.close();
}}finally{await browser.close()}
console.log('PASS: commercial browser persistence, restore, reset and five viewports');
