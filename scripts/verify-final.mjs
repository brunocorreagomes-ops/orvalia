import assert from 'node:assert/strict';
import fs from 'node:fs';
import { chromium } from 'playwright';
const base='http://127.0.0.1:4173';
const browser=await chromium.launch({headless:true});
const samples=[];
try {
  for(let i=0;i<3;i++){
    const page=await browser.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true,deviceScaleFactor:1});
    const cdp=await page.context().newCDPSession(page);
    await cdp.send('Network.enable');
    await cdp.send('Network.setCacheDisabled',{cacheDisabled:true});
    await cdp.send('Network.emulateNetworkConditions',{offline:false,latency:150,downloadThroughput:200000,uploadThroughput:93750,connectionType:'cellular4g'});
    await cdp.send('Emulation.setCPUThrottlingRate',{rate:4});
    await page.addInitScript(()=>{
      window.__orvaliaPerf={lcp:0,cls:0};
      new PerformanceObserver(list=>{for(const e of list.getEntries())window.__orvaliaPerf.lcp=e.startTime}).observe({type:'largest-contentful-paint',buffered:true});
      new PerformanceObserver(list=>{for(const e of list.getEntries())if(!e.hadRecentInput)window.__orvaliaPerf.cls+=e.value}).observe({type:'layout-shift',buffered:true});
    });
    await page.goto(base+'/',{waitUntil:'load',timeout:60000});
    await page.waitForTimeout(1800);
    const sample=await page.evaluate(()=>({...window.__orvaliaPerf,transferredBytes:performance.getEntriesByType('resource').reduce((sum,e)=>sum+e.transferSize,0)}));
    assert(sample.lcp>0,'LCP measurement available');
    samples.push(sample);await page.close();
  }
  const medianLcp=samples.map(s=>s.lcp).sort((a,b)=>a-b)[1];
  console.log('Simulated mobile performance:',JSON.stringify({medianLcp,samples}));
  fs.writeFileSync('validation-screenshots/performance.json',JSON.stringify({medianLcp,samples},null,2));
  assert(medianLcp<=2500,'Median LCP exceeds 2.5 seconds on simulated mobile network');
  assert(samples.every(s=>s.cls<=0.1),'Unexpected layout shift');
  const page=await browser.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
  let received;
  await page.route('https://orvalia-contact-api.plasmaframe.chatgpt.site/api/contact',async route=>{
    const headers={'access-control-allow-origin':'*','access-control-allow-methods':'POST, OPTIONS','access-control-allow-headers':'content-type'};
    if(route.request().method()==='OPTIONS')return route.fulfill({status:204,headers});
    received=route.request().postDataJSON();
    await route.fulfill({status:200,headers,contentType:'application/json',body:JSON.stringify({ok:true,requestId:'homologacao-mock'})});
  });
  await page.goto(base+'/contato/?servico=comercial');
  await page.locator('#inquiry-name').fill('Teste de homologação');
  await page.locator('#inquiry-company').fill('Orvalia');
  await page.locator('#inquiry-email').fill('teste@example.com');
  await page.getByRole('button',{name:'Enviar meu projeto'}).click();
  await page.getByRole('heading',{name:'Seu projeto chegou até nós.'}).waitFor();
  assert.equal(received.priority,'Diagnóstico completo');
  assert.match(received.context,/Consultoria comercial/);
  await page.close();
  console.log('PASS: browser form sends correct data and displays confirmed receipt.');
} finally {await browser.close();}
